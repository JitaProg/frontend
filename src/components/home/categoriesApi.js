const pageSize = 50
const maxPages = 100
const isCategoryId = (id) => typeof id === 'string' && /^[0-9a-f]{24}$/.test(id)
const invalidResponse = () => new Error('Resposta de categories no vàlida')

export async function loadHomeCategories(signal) {
  const categories = new Map()
  let total
  let pages = 1

  for (let page = 1; page <= pages; page += 1) {
    signal.throwIfAborted()
    const params = new URLSearchParams({ active: 'true', sort: '_id', limit: pageSize, page })
    const response = await fetch(`/api/categories?${params}`, { credentials: 'omit', signal })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const { success, data, pagination } = (await response.json()) ?? {}
    const count = pagination?.total
    const pageCount = pagination?.totalPages
    if (
      success !== true ||
      !Number.isSafeInteger(count) || count < 0 ||
      pageCount !== Math.ceil(count / pageSize) || pageCount > maxPages ||
      pagination.page !== page || pagination.limit !== pageSize ||
      !Array.isArray(data) || data.length !== Math.min(pageSize, Math.max(0, count - (page - 1) * pageSize)) ||
      (page > 1 && count !== total)
    ) throw invalidResponse()

    if (page === 1) {
      total = count
      pages = pageCount
    }

    for (const category of data) {
      const id = category?._id
      const label = typeof category?.name === 'string' ? category.name.trim() : ''
      // A duplicate suggests the list changed between pages; don't show an incomplete grid.
      if (!isCategoryId(id) || !label || categories.has(id)) throw invalidResponse()
      categories.set(id, { id, label })
    }
  }

  return [...categories.values()].sort((a, b) => a.label.localeCompare(b.label, 'ca'))
}
