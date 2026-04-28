type TokenPaginationRequestOptions<TResponse, TItems> = {
  pageSize: number
  fetchPage: (pageToken: string, pageSize: number) => Promise<TResponse>
  mapItems: (response: TResponse) => TItems[]
  mapTotalCount?: (response: TResponse) => number
  mapNextPageToken?: (response: TResponse) => string
  immediate?: boolean
}

export const useTokenPaginationRequest = <TResponse, TItems>(
  options: TokenPaginationRequestOptions<TResponse, TItems>,
) => {
  const pageToken = ref("")
  const prevTokens = ref<string[]>([""])
  const items = ref<TItems[]>([])
  const response = ref<TResponse | null>(null)
  const totalCount = ref(0)
  const nextPageToken = ref("")
  const loading = ref(false)
  const error = ref(false)

  const canGoPrev = computed(() => prevTokens.value.length > 1)

  const reset = () => {
    pageToken.value = ""
    prevTokens.value = [""]
    items.value = []
    totalCount.value = 0
    nextPageToken.value = ""
    error.value = false
  }

  const loadPage = async (token = "") => {
    loading.value = true
    error.value = false

    try {
      const result = await options.fetchPage(token, options.pageSize)
      response.value = result
      items.value = options.mapItems(result) ?? []
      totalCount.value = options.mapTotalCount?.(result) ?? items.value.length
      nextPageToken.value = options.mapNextPageToken?.(result) ?? ""
      pageToken.value = token
      return result
    } catch {
      error.value = true
      return null
    } finally {
      loading.value = false
    }
  }

  const loadNext = async () => {
    if (!nextPageToken.value) return
    prevTokens.value.push(nextPageToken.value)
    await loadPage(nextPageToken.value)
  }

  const loadPrev = async () => {
    if (prevTokens.value.length < 2) return
    prevTokens.value.pop()
    const token = prevTokens.value[prevTokens.value.length - 1] ?? ""
    await loadPage(token)
  }

  return {
    pageToken,
    prevTokens,
    items,
    response,
    totalCount,
    nextPageToken,
    loading,
    error,
    canGoPrev,
    reset,
    loadPage,
    loadNext,
    loadPrev,
  }
}
