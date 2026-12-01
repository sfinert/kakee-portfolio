"""Derive the frames a work page's build sequence needs when a render does not share the others' camera.

Most works wipe between renders that already line up, so their pages use the files in media/works/
as they are. Only the frames listed here are framed differently and get a fitted copy in
media/process/<work>/. Food Truck has its own script (align-foodtruck-build.py) because it also
removes a badge and matches backgrounds.

    python3 scripts/asset-prep/align-build-frames.py

Needs opencv-python-headless and numpy.
"""
import os
import cv2
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'media')

# Each frame is resized to the reference render's size, then scaled about the centre and shifted
# (pixels of the reference). Values were found by edge correlation and checked by eye.
FRAMES = [
    {
        'source': 'works/keychain.jpg',           # the studio render, framed about 4 % wider
        'reference': 'works/keychain-alt.jpg',    # the wireframe and the other renders share this camera
        'target': 'process/keychain/build-studio.jpg',
        'scale': 1.0397, 'shift': (10, 34),
    },
]


def main():
    for frame in FRAMES:
        reference = cv2.imread(os.path.join(ROOT, frame['reference']))
        height, width = reference.shape[:2]
        image = cv2.resize(cv2.imread(os.path.join(ROOT, frame['source'])), (width, height), interpolation=cv2.INTER_AREA)
        scale, (shift_x, shift_y) = frame['scale'], frame['shift']
        matrix = np.float32([
            [scale, 0, shift_x + (1 - scale) * width / 2],
            [0, scale, shift_y + (1 - scale) * height / 2],
        ])
        image = cv2.warpAffine(image, matrix, (width, height), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        target = os.path.join(ROOT, frame['target'])
        os.makedirs(os.path.dirname(target), exist_ok=True)
        cv2.imwrite(target, image, [cv2.IMWRITE_JPEG_QUALITY, 90])
        print(target, width, 'x', height)


if __name__ == '__main__':
    main()
