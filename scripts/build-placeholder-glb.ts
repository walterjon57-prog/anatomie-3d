/**
 * Erzeugt public/models/placeholder-body.glb aus den Platzhalter-Daten.
 * Dient zum Testen der GLB-Ladestrecke, bis echte anatomische Modelle vorliegen.
 *
 * Aufruf: npm run models:placeholder
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Group, Mesh, MeshStandardMaterial, Scene } from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { structures } from '../src/data/structures.ts'
import { createPrimitiveGeometry } from '../src/utils/createPrimitiveGeometry.ts'

// Node hat keinen FileReader; der GLTFExporter braucht ihn für das Binärformat.
class NodeFileReader {
  result: ArrayBuffer | string | null = null
  onloadend: (() => void) | null = null
  readAsArrayBuffer(blob: Blob) {
    void blob.arrayBuffer().then((buffer) => {
      this.result = buffer
      this.onloadend?.()
    })
  }
  readAsDataURL(blob: Blob) {
    void blob.arrayBuffer().then((buffer) => {
      this.result = `data:${blob.type || 'application/octet-stream'};base64,${Buffer.from(buffer).toString('base64')}`
      this.onloadend?.()
    })
  }
}
;(globalThis as Record<string, unknown>).FileReader ??= NodeFileReader

const scene = new Scene()

for (const structure of structures) {
  const group = new Group()
  group.name = structure.modelNode ?? structure.id
  const material = new MeshStandardMaterial({ color: structure.color, roughness: 0.55 })

  structure.placeholderMeshes.forEach((def, i) => {
    const mesh = new Mesh(createPrimitiveGeometry(def), material)
    mesh.name = `${group.name}_${i}`
    mesh.position.set(...def.position)
    if (def.rotation) mesh.rotation.set(...def.rotation)
    if (def.scale) mesh.scale.set(...def.scale)
    group.add(mesh)
  })
  scene.add(group)
}

const result = await new GLTFExporter().parseAsync(scene, { binary: true })
const outDir = new URL('../public/models/', import.meta.url)
mkdirSync(outDir, { recursive: true })
const outFile = new URL('placeholder-body.glb', outDir)
writeFileSync(outFile, Buffer.from(result as ArrayBuffer))
console.log(`GLB geschrieben: ${fileURLToPath(outFile)} (${structures.length} Strukturen)`)
