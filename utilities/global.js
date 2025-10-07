export let GLOBALCACHEOBJ = {};


export const getGlobalCache = (key) => {
    const cacheItem = GLOBALCACHEOBJ[key];
    if (!cacheItem) return null;
    const { data, expiry } = cacheItem;
    const now = Math.floor(Date.now() / 1000);
    if (expiry && now >= expiry) {
        delete GLOBALCACHEOBJ[key];
        return null;
    }
    return data;
};

export const setGlobalCache = (key, data, time = 60000) => {
    let obj = {
        data: data,
        expiry: Math.floor(Date.now() / 1000) + time
    }
    GLOBALCACHEOBJ[key] = obj;
}