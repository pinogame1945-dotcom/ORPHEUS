import unittest
from unittest.mock import patch
import numpy as np
from PIL import Image
from psd_tools import PSDImage
from psd_tools.api.layers import PixelLayer
from scripts.prepare_cast import transparent_composite

class CastTest(unittest.TestCase):
    def test_real_psd_with_opaque_preview_and_transparent_layer_canvas(self):
        psd = PSDImage.new("RGB", (20, 20))
        layer = PixelLayer.frompil(Image.new("RGB", (6, 6), (100, 200, 100)),
                                   psd, "portrait", top=5, left=4)
        if layer not in psd:
            psd.append(layer)
        image = transparent_composite(psd)
        self.assertEqual(image.mode, "RGBA")
        self.assertEqual(image.getchannel("A").getextrema(), (0, 255))
        self.assertEqual(image.getpixel((5, 6)), (100, 200, 100, 255))
        self.assertEqual(image.getpixel((0, 0))[3], 0)

    def test_raw_alpha_preserved(self):
        color = np.full((3, 3, 3), 0.5)
        alpha = np.zeros((3, 3, 1))
        alpha[1, 1, 0] = 0.5
        with patch("scripts.prepare_cast.composite", return_value=(color, alpha, alpha)):
            image = transparent_composite([])
        self.assertEqual(image.getpixel((1, 1)), (128, 128, 128, 128))
        self.assertEqual(image.getpixel((0, 0))[3], 0)

    def test_opaque_or_empty_is_rejected(self):
        color = np.ones((3, 3, 3))
        for value in (0.0, 1.0):
            alpha = np.full((3, 3, 1), value)
            with patch("scripts.prepare_cast.composite", return_value=(color, alpha, alpha)):
                with self.assertRaises(RuntimeError):
                    transparent_composite([])

if __name__ == "__main__":
    unittest.main()
