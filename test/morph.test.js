import { describe, it, assert, beforeEach, afterEach } from "vitest"
import { fixture, executeStream, nextFrame, registerAction } from "./test_helpers"

registerAction()

describe("morph", () => {
  describe("default", () => {
    it("should morph the target element itself", async () => {
      const container = await fixture('<div id="element" class="old"><p>old</p></div>')
      const element = document.querySelector("#element")

      await executeStream(
        '<turbo-stream action="morph" target="element"><template><div id="element" class="new"><p>a</p><p>b</p></div></template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element" class="new"><p>a</p><p>b</p></div>')
      assert.equal(document.querySelector("#element"), element)
    })
  })

  describe("children-only", () => {
    it("should keep all template children", async () => {
      const container = await fixture('<div id="element" class="kept"><p>old</p></div>')
      const paragraph = container.querySelector("p")

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template><p>a</p><p>b</p></template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element" class="kept"><p>a</p><p>b</p></div>')
      assert.equal(container.querySelector("p"), paragraph)
    })

    it("should morph multiple targets", async () => {
      const container = await fixture('<div class="target"></div><section class="target"><p>old</p></section>')

      await executeStream(
        '<turbo-stream action="morph" targets=".target" children-only><template><p>a</p><p>b</p></template></turbo-stream>',
      )

      assert.equal(
        container.innerHTML,
        '<div class="target"><p>a</p><p>b</p></div><section class="target"><p>a</p><p>b</p></section>',
      )
    })

    it("should support text-only templates", async () => {
      const container = await fixture('<div id="element"><p>old</p></div>')

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template>just text</template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element">just text</div>')
    })

    it("should support mixed text and element children", async () => {
      const container = await fixture('<div id="element"><p>old</p></div>')

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template>one <b>two</b> three</template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element">one <b>two</b> three</div>')
    })

    it("should empty the target for an empty template", async () => {
      const container = await fixture('<div id="element"><p>old</p></div>')

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template></template></turbo-stream>',
      )

      assert.equal(container.innerHTML, '<div id="element"></div>')
    })
  })

  describe("lazy turbo-frame", () => {
    const lazyFrame =
      '<div style="height: 5000px"></div><turbo-frame id="frame" src="/frame.html" loading="lazy">old</turbo-frame>'

    let requests = 0
    const countRequest = () => requests++

    beforeEach(() => {
      requests = 0
      document.addEventListener("turbo:before-fetch-request", countRequest)
    })

    afterEach(() => {
      document.removeEventListener("turbo:before-fetch-request", countRequest)
    })

    async function settle() {
      for (let i = 0; i < 5; i++) await nextFrame()
    }

    it("should not load the frame when the template drops src and loading", async () => {
      const container = await fixture(lazyFrame)
      const frame = container.querySelector("turbo-frame")

      await executeStream(
        '<turbo-stream action="morph" target="frame"><template><turbo-frame id="frame">new</turbo-frame></template></turbo-stream>',
      )
      await settle()

      assert.equal(requests, 0)
      assert.equal(frame.outerHTML, '<turbo-frame id="frame">new</turbo-frame>')
      assert.equal(container.querySelector("turbo-frame"), frame)
    })

    it("should not load a nested frame with children-only", async () => {
      const container = await fixture(`<div id="element">${lazyFrame}</div>`)

      await executeStream(
        '<turbo-stream action="morph" target="element" children-only><template><div style="height: 5000px"></div><turbo-frame id="frame">new</turbo-frame></template></turbo-stream>',
      )
      await settle()

      assert.equal(requests, 0)
      assert.equal(container.querySelector("turbo-frame").outerHTML, '<turbo-frame id="frame">new</turbo-frame>')
    })

    it("should keep src and loading when the template has them", async () => {
      const container = await fixture(lazyFrame)

      await executeStream(
        '<turbo-stream action="morph" target="frame"><template><turbo-frame id="frame" src="/frame.html" loading="lazy">new</turbo-frame></template></turbo-stream>',
      )
      await settle()

      const frame = container.querySelector("turbo-frame")

      assert.equal(requests, 0)
      assert.equal(frame.getAttribute("src"), "/frame.html")
      assert.equal(frame.getAttribute("loading"), "lazy")
      assert.equal(frame.textContent, "new")
    })
  })
})
