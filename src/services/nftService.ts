export type NftItem = {
    id: string;
    name: string;
};

const API_URL = 'https://api.coingecko.com/api/v3/nfts/list';

export async function fetchNfts(): Promise<NftItem[]> {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map((it: any, idx: number) => ({
        id: String(it.id ?? it.contract_address ?? idx),
        name: String(it.name ?? 'Unnamed'),
    }));
}
