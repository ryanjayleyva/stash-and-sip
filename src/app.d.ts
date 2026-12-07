// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { NoteMetadata } from '#lib/notes.ts'

declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    interface PageData {
      /** Returned by the note route; absent on the index and error pages. */
      metadata?: NoteMetadata
    }
    // interface PageState {}
    // interface Platform {}
  }
}

export {}
