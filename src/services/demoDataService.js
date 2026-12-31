import seedData from '../data/seedData.json'

const storageKey = 'safari-demo-data-v1'
const collectionNames = ['profiles', 'drivers', 'vehicles', 'fare_rules', 'rides', 'payments', 'ratings', 'complaints']

function hasRequiredCollections(data) {
  return data && collectionNames.every((name) => Array.isArray(data[name])) && data.map_preview
}

function getStorage() {
  if (typeof window === 'undefined') {
    throw new Error('Demo data storage is only available in the browser.')
  }

  return window.localStorage
}

export async function readDemoData() {
  const storage = getStorage()
  const storedData = storage.getItem(storageKey)

  if (storedData) {
    try {
      const parsedData = JSON.parse(storedData)
      if (hasRequiredCollections(parsedData)) return parsedData
    } catch {
      return resetDemoDataStore()
    }
  }

  return resetDemoDataStore()
}

export async function saveDemoData(data) {
  if (!hasRequiredCollections(data)) {
    throw new Error('Cannot save invalid SAFARI demo data.')
  }

  getStorage().setItem(storageKey, JSON.stringify(data))
  return data
}

export async function updateDemoData(update) {
  const currentData = await readDemoData()
  const updatedData = update(currentData) ?? currentData
  return saveDemoData(updatedData)
}

export async function resetDemoDataStore() {
  const data = structuredClone(seedData)
  getStorage().setItem(storageKey, JSON.stringify(data))
  return data
}