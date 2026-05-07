import { useEffect, useState } from "react";
import type { AxiosResponse } from "axios";

export const useFetch = <T>(apiFunc: () => Promise<AxiosResponse<T>>) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = () => {
        setLoading(true);
        setError(null);
        apiFunc()
            .then((res: AxiosResponse<T>) => setData(res.data))
            .catch((err: any) => setError(err.response?.data?.message || 'Došlo je do greške prilikom učitavanja podataka.'))
            .finally(() => setLoading(false));
    };
    useEffect(() => {
        fetchData();
    }, []);
    return { data, loading, error , refetch: fetchData };
};