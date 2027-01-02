"""Turns the Fusion 360 STEP export into a GLB with part names and colours (metres, Z up).
Needs: pip install cadquery-ocp
Usage: python3 scripts/step-to-glb.py model.step raw.glb
Then:  node scripts/optimize-step-model.mjs raw.glb public/models/ekart-v2.glb
"""
import sys
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.Message import Message_ProgressRange
from OCP.RWGltf import RWGltf_CafWriter
from OCP.RWMesh import RWMesh_CoordinateSystem, RWMesh_NameFormat
from OCP.STEPCAFControl import STEPCAFControl_Reader
from OCP.TCollection import TCollection_AsciiString, TCollection_ExtendedString
from OCP.TDocStd import TDocStd_Document
from OCP.XCAFDoc import XCAFDoc_DocumentTool, XCAFDoc_ShapeTool
from OCP.collections import IndexedDataMap_TCollection_AsciiString_TCollection_AsciiString as FileInfo
from OCP.collections import Sequence_TDF_Label

source, target = sys.argv[1:3]
doc = TDocStd_Document(TCollection_ExtendedString("XmlXCAF"))
reader = STEPCAFControl_Reader()
reader.SetColorMode(True)
reader.SetNameMode(True)
reader.ReadFile(source)
reader.Transfer(doc)

shapes = Sequence_TDF_Label()
XCAFDoc_DocumentTool.ShapeTool_s(doc.Main()).GetFreeShapes(shapes)
for i in range(1, shapes.Length() + 1):
    BRepMesh_IncrementalMesh(XCAFDoc_ShapeTool.GetShape_s(shapes.Value(i)), 0.35, False, 0.45, True)

writer = RWGltf_CafWriter(TCollection_AsciiString(target), True)
space = writer.ChangeCoordinateSystemConverter()
space.SetInputLengthUnit(0.001)
space.SetOutputLengthUnit(1.0)
z_up = RWMesh_CoordinateSystem.RWMesh_CoordinateSystem_Zup
space.SetInputCoordinateSystem(z_up)
space.SetOutputCoordinateSystem(z_up)
writer.SetNodeNameFormat(RWMesh_NameFormat.RWMesh_NameFormat_InstanceOrProduct)
writer.SetMergeFaces(True)
sys.exit(0 if writer.Perform(doc, FileInfo(), Message_ProgressRange()) else 1)
