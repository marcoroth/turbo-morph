import { afterEach } from "vitest"
import * as Turbo from "@hotwired/turbo"

import TurboMorph from "../src"

const fixtureContainers = new Set()

afterEach(() => {
  fixtureContainers.forEach((container) => container.remove())
  fixtureContainers.clear()
})

export async function fixture(template) {
  const container = document.createElement("div")
  container.innerHTML = template
  document.body.append(container)
  fixtureContainers.add(container)

  await nextFrame()

  return container
}

export function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()))
}

export async function executeStream(html) {
  document.body.insertAdjacentHTML("beforeend", html)
  await nextFrame()
}

export function registerAction() {
  TurboMorph.initialize(Turbo.StreamActions)
}
