import * as migration_20261224_221510_init from './20261224_221510_init'
import * as migration_20261227_145728_languages from './20261227_145728_languages'
import * as migration_20261227_154240_locales from './20261227_154240_locales'
import * as migration_20261227_224748_materials from './20261227_224748_materials'
import * as migration_20261228_000118_page_photo from './20261228_000118_page_photo'
import * as migration_20261228_142640_storage_key from './20261228_142640_storage_key'

export const migrations = [
  {
    up: migration_20261224_221510_init.up,
    down: migration_20261224_221510_init.down,
    name: '20261224_221510_init',
  },
  {
    up: migration_20261227_145728_languages.up,
    down: migration_20261227_145728_languages.down,
    name: '20261227_145728_languages',
  },
  {
    up: migration_20261227_154240_locales.up,
    down: migration_20261227_154240_locales.down,
    name: '20261227_154240_locales',
  },
  {
    up: migration_20261227_224748_materials.up,
    down: migration_20261227_224748_materials.down,
    name: '20261227_224748_materials',
  },
  {
    up: migration_20261228_000118_page_photo.up,
    down: migration_20261228_000118_page_photo.down,
    name: '20261228_000118_page_photo',
  },
  {
    up: migration_20261228_142640_storage_key.up,
    down: migration_20261228_142640_storage_key.down,
    name: '20261228_142640_storage_key',
  },
]
