export function openIndexedDB(dbName: string,storeName:string): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(dbName);
        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(storeName)) {
                db.createObjectStore(storeName, { keyPath: 'id', autoIncrement: true });
            }
        };
        request.onsuccess = (event) => {
            resolve((event.target as IDBOpenDBRequest).result);
        };
        request.onerror = (event) => {
            reject('IndexedDB error: ' + (event.target as IDBRequest).error);
        };
    });
}

export async function storeData<T>(db: IDBDatabase, storeName: string, data:T): Promise<void> {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readwrite');
        const objectStore = transaction.objectStore(storeName);
        const request = objectStore.put(data); 
        request.onsuccess = () => {
            resolve();
        };
        request.onerror = (event) => {
            reject('Error storing data: ' + (event.target as IDBRequest).error);
        };
    });
}

export async function retrieveData(db: IDBDatabase, storeName: string, key: IDBValidKey): Promise<any> {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readonly');
        const objectStore = transaction.objectStore(storeName);
        const request = objectStore.get(key);
        request.onsuccess = () => {
            resolve(request.result);
        };
        request.onerror = (event) => {
            reject('Error retrieving data: ' + (event.target as IDBRequest).error);
        };
    });
}


export async function deleteDatabase(DB_NAME: string) {
    const request = indexedDB.deleteDatabase(DB_NAME);
    request.onsuccess = function () {
    };
    request.onerror = function (event: Event) {
        console.error("Error deleting database:", (event.target as IDBRequest).error);
    };
    request.onblocked = function () {
        console.warn("Deletion blocked; close other tabs/windows using the database.");
    };
}