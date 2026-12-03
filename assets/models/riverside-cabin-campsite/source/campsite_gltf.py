"""Preserve the river and fire pigments in portable glTF.

Blender exports each vertex color layer on a joined mesh, filling unused
layers with white. glTF viewers shade with COLOR_0, so each painted primitive
needs its own pigment in that slot. Fire itself is unlit in glTF because an
emissive color factor cannot sample a vertex color layer.
"""
import json
from pathlib import Path
import struct


def has_pigment(document, buffer, index):
    accessor = document['accessors'][index]
    view = document['bufferViews'][accessor['bufferView']]
    assert 'EXT_meshopt_compression' not in view.get('extensions', {})
    code = {5121: 'B', 5123: 'H', 5126: 'f'}[accessor['componentType']]
    channels = {'VEC3': 3, 'VEC4': 4}[accessor['type']]
    size = struct.calcsize('<'+code)
    stride = view.get('byteStride', channels*size)
    start = view.get('byteOffset',0)+accessor.get('byteOffset',0)
    for i in range(accessor['count']):
        red,green,blue = struct.unpack_from('<'+code*3,buffer,start+i*stride)
        if red!=green or green!=blue:
            return True
    return False


def finish_campsite_gltf(path):
    path=Path(path)
    data=path.read_bytes()
    size,kind=struct.unpack_from('<I4s',data,12)
    assert kind==b'JSON'
    document=json.loads(data[20:20+size])
    tail=data[20+size:]
    _,kind=struct.unpack_from('<I4s',tail)
    assert kind==b'BIN\0'
    buffer=memoryview(tail)[8:]
    found=set()
    for mesh in document['meshes']:
        for part in mesh['primitives']:
            material=document['materials'][part['material']]
            name=material['name']
            is_flame='Layered fire amber orange' in name
            if not is_flame and 'Water with blue-green shallows' not in name:
                continue
            attrs=part['attributes']
            pigments=[attrs[key] for key in attrs
                      if key.startswith('COLOR_') and has_pigment(document,buffer,attrs[key])]
            assert len(pigments)==1,(name,pigments)
            for key in list(attrs):
                if key.startswith('COLOR_'):
                    del attrs[key]
            attrs['COLOR_0']=pigments[0]
            if is_flame:
                material.pop('emissiveFactor',None)
                material.setdefault('extensions',{}).pop('KHR_materials_emissive_strength',None)
                material['extensions']['KHR_materials_unlit']={}
            found.add(is_flame)
    assert found=={False,True}
    used=document.setdefault('extensionsUsed',[])
    if 'KHR_materials_unlit' not in used:
        used.append('KHR_materials_unlit')
    raw=json.dumps(document,ensure_ascii=False,separators=(',',':')).encode()
    raw+=b' '*((-len(raw))%4)
    result=struct.pack('<4sII',b'glTF',2,20+len(raw)+len(tail))+struct.pack('<I4s',len(raw),b'JSON')+raw+tail
    temporary=path.with_suffix('.tmp.glb')
    temporary.write_bytes(result)
    temporary.replace(path)


if __name__=='__main__':
    import sys
    finish_campsite_gltf(sys.argv[1])
