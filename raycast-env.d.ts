/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** T.LY API Token - Create an API token at https://t.ly/settings#/api */
  "apiToken": string,
  /** Default Short Domain - Optional custom short domain, including https:// */
  "defaultDomain"?: string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `shorten-url` command */
  export type ShortenUrl = ExtensionPreferences & {}
  /** Preferences accessible in the `shorten-clipboard` command */
  export type ShortenClipboard = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `shorten-url` command */
  export type ShortenUrl = {
  /** https://example.com/article */
  "longUrl": string,
  /** Optional short domain */
  "domain": string,
  /** Optional description */
  "description": string
}
  /** Arguments passed to the `shorten-clipboard` command */
  export type ShortenClipboard = {}
}
