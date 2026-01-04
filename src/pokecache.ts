type CacheEntry<T> = {
    val: T
    createdAt: number
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>()
    #reapIntervalId: NodeJS.Timeout | undefined = undefined
    #interval: number

    constructor(cacheInterval: number) {
        this.#interval = cacheInterval
        this.#startReapLoop()
    }

    add<T>(key: string, value: T) {
        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: value,
        };
        this.#cache.set(key, entry)
    }

    get<T>(key: string) {
        const entry = this.#cache.get(key)
        if (entry === undefined) {
            return
        }
        return entry.val as T;
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => {
            this.#reap()
        }, this.#interval)
    }

    #reap() {
        const now = Date.now();
        for (const [key, cache] of this.#cache) {
            if (cache.createdAt > (now - this.#interval)) {
                continue
            }

            this.#cache.delete(key)
        }
    }

    stopReapLoop() {
        if (this.#reapIntervalId === undefined) return

        clearInterval(this.#reapIntervalId)
        this.#reapIntervalId = undefined
    }
}
