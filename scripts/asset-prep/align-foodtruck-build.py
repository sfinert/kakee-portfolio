"""Build the three frames of the Food Truck page's wire -> clay -> final sequence.

The wireframe and clay renders share one camera. The final render was framed about 5 % wider,
so it is scaled and shifted onto the other two (values found by edge correlation, checked by eye).
The challenge badge sits in a different place in each render and would jump during the wipe,
so it is painted out of these derived frames only. The untouched renders stay in media/works/.
Each render also has its own background grey; all three are shifted to the page's #050505 so the
frame has no visible edge while one render wipes over another.

    python3 scripts/asset-prep/align-foodtruck-build.py

Needs opencv-python-headless and numpy.
"""
import os
import cv2
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'media')
SRC = os.path.join(ROOT, 'works')
OUT = os.path.join(ROOT, 'process', 'foodtruck')

# final -> clay: x' = S * x + TX, y' = S * y + TY
S, TX, TY = 1.052, -56.0, -40.0
PAGE_BLACK = 5


def remove_badge(image):
    """Paint out the saturated badge in the lower right corner with the surrounding background."""
    y0, x0 = 1080, 1500
    corner = cv2.cvtColor(image[y0:, x0:], cv2.COLOR_BGR2HSV)
    badge = ((corner[..., 1] > 70) & (corner[..., 2] > 60)).astype(np.uint8)
    if not badge.any():
        return image
    badge = cv2.dilate(badge, np.ones((31, 31), np.uint8))
    mask = np.zeros(image.shape[:2], np.uint8)
    mask[y0:, x0:] = badge * 255
    return cv2.inpaint(image, mask, 9, cv2.INPAINT_TELEA)


def match_background(image):
    """Shift the render so its backdrop, read from the outer border, lands on the page black."""
    grey = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    border = np.concatenate([grey[:24].ravel(), grey[-24:].ravel(), grey[:, :24].ravel(), grey[:, -24:].ravel()])
    shift = PAGE_BLACK - float(np.median(border))
    if shift >= 0:
        # Lift the floor without touching the highlights.
        lifted = image.astype(np.float32) * (255 - shift) / 255 + shift
    else:
        lifted = image.astype(np.float32) + shift
    return np.clip(lifted, 0, 255).astype(np.uint8)


def main():
    os.makedirs(OUT, exist_ok=True)
    for name in ('wire', 'clay', 'final'):
        image = cv2.imread(os.path.join(SRC, f'food-truck-{name}.jpg'))
        image = remove_badge(image)
        if name == 'final':
            height, width = image.shape[:2]
            matrix = np.float32([[S, 0, TX], [0, S, TY]])
            image = cv2.warpAffine(image, matrix, (width, height), flags=cv2.INTER_CUBIC)
        image = match_background(image)
        target = os.path.join(OUT, f'build-{name}.jpg')
        cv2.imwrite(target, image, [cv2.IMWRITE_JPEG_QUALITY, 88])
        print(target, image.shape[1], 'x', image.shape[0])


if __name__ == '__main__':
    main()
