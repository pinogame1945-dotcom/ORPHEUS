import unittest
from PIL import Image
from scripts.prepare_cast import transparent_composite

class FakePSD:
    def __init__(self, image):
        self.image = image
        self.calls = []
    def __iter__(self):
        return iter([])
    def composite(self, **kwargs):
        self.calls.append(kwargs)
        return self.image

class CastTest(unittest.TestCase):
    def test_layer_composite_ignores_flattened_preview(self):
        image = Image.new("RGBA", (10, 10))
        image.putpixel((5, 5), (100, 200, 100, 255))
        psd = FakePSD(image)
        self.assertEqual(transparent_composite(psd).getchannel("A").getextrema(), (0, 255))
        self.assertTrue(psd.calls[0]["ignore_preview"])
        self.assertEqual(psd.calls[0]["alpha"], 0.0)
    def test_opaque_or_empty_is_rejected(self):
        for alpha in (0, 255):
            with self.assertRaises(RuntimeError):
                transparent_composite(FakePSD(Image.new("RGBA", (10, 10), (1, 2, 3, alpha))))

if __name__ == "__main__":
    unittest.main()
