// @vitest-environment jsdom

import { beforeEach, expect, test } from "vitest"
import { StreamActions } from "@hotwired/turbo"
import { initialize } from "../src/index"

// Vitest keeps Node's own `CustomEvent` global, which jsdom's `dispatchEvent` rejects.
globalThis.CustomEvent = document.defaultView.CustomEvent

initialize(StreamActions)

const stream = async (attributes, template) => {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<turbo-stream action="morph" ${attributes}><template>${template}</template></turbo-stream>`
  )

  await document.querySelector("turbo-stream")?.renderPromise
}

let container

beforeEach(() => {
  document.body.innerHTML = "<main></main>"
  container = document.querySelector("main")
})

test("children-only keeps all template children", async () => {
  container.innerHTML = `<div id="x" class="kept"><p>old</p></div>`
  const paragraph = document.querySelector("p")

  await stream(`target="x" children-only`, `<p>a</p><p>b</p>`)

  expect(container.innerHTML).toBe(`<div id="x" class="kept"><p>a</p><p>b</p></div>`)
  expect(document.querySelector("p")).toBe(paragraph)
})

test("children-only morphs every target", async () => {
  container.innerHTML = `<div class="x"></div><ul class="x"><li>old</li></ul>`

  await stream(`targets=".x" children-only`, `<p>a</p><p>b</p>`)

  expect(container.innerHTML).toBe(
    `<div class="x"><p>a</p><p>b</p></div><ul class="x"><p>a</p><p>b</p></ul>`
  )
})

test("children-only supports text-only templates", async () => {
  container.innerHTML = `<div id="x"><p>old</p></div>`

  await stream(`target="x" children-only`, `just text`)

  expect(container.innerHTML).toBe(`<div id="x">just text</div>`)
})

test("children-only supports mixed text and element children", async () => {
  container.innerHTML = `<div id="x"><p>old</p></div>`

  await stream(`target="x" children-only`, `one <b>two</b> three`)

  expect(container.innerHTML).toBe(`<div id="x">one <b>two</b> three</div>`)
})

test("children-only empties the target for an empty template", async () => {
  container.innerHTML = `<div id="x"><p>old</p></div>`

  await stream(`target="x" children-only`, ``)

  expect(container.innerHTML).toBe(`<div id="x"></div>`)
})

test("morphs the target element itself by default", async () => {
  container.innerHTML = `<div id="x" class="old"><p>old</p></div>`
  const element = document.getElementById("x")

  await stream(`target="x"`, `<div id="x" class="new"><p>a</p><p>b</p></div>`)

  expect(container.innerHTML).toBe(`<div id="x" class="new"><p>a</p><p>b</p></div>`)
  expect(document.getElementById("x")).toBe(element)
})
