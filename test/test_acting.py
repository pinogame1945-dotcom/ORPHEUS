import unittest
from scripts.cast_acting import union_bbox, select, requested_roles

class Layer:
    def __init__(self, name):
        self.name = name
        self.visible = True

class ActingTest(unittest.TestCase):
    def test_exclusive_selection(self):
        layers = [Layer("a"), Layer("b")]
        self.assertIs(select(layers, "b"), layers[1])
        self.assertEqual([layer.visible for layer in layers], [False, True])
        select(layers, None)
        self.assertFalse(any(layer.visible for layer in layers))
        with self.assertRaises(RuntimeError):
            select(layers, "missing")
    def test_union(self):
        self.assertEqual(union_bbox((3, 4, 6, 8), (1, 5, 9, 10)), (1, 4, 9, 10))
    def test_only_requested_roles(self):
        episode = {"scenes": [{}, {"stage": {"a": {"emotion": "happy", "pose": "raise"}}}, {}]}
        self.assertEqual(requested_roles(episode, "a"), [("happy", "raise"), ("normal", "neutral")])
        self.assertEqual(requested_roles(episode, "b"), [("normal", "neutral")])
