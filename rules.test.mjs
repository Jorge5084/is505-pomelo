import {test} from 'node:test'
import assert from 'node:assert/strict'
import {example, validate} from './server/domain.mjs'

test('Una sesión válida debe pertenecer a un proyecto existente', () => {
  assert.equal(validate(example), undefined)
})

test('La aplicación rechaza una sesión sin proyecto relacionado', () => {
  const invalid = structuredClone(example)
  invalid.sessions[0].projectId = 'proyecto-inexistente'
  assert.equal(validate(invalid), 'La sesión requiere un proyecto, una fecha y una duración válida.')
})

test('La aplicación rechaza una duración fuera del límite permitido', () => {
  const invalid = structuredClone(example)
  invalid.sessions[0].minutes = 1441
  assert.equal(validate(invalid), 'La sesión requiere un proyecto, una fecha y una duración válida.')
})
