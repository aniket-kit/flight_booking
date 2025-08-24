'use client';

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export const useParamsData = (initialValue, callBack) => {
    const [data, setData] = useState(initialValue);
    const [error, setError] = useState(false);
    const searchParams = useSearchParams();

    useEffect(() => {
        setError(false);
        try {
            const raw = searchParams.get("data"); 
            const decoded = JSON.parse(decodeURIComponent(raw));
            setData(decoded);
        } catch (error) {
            console.error("Error parsing search params",error);
            setError(true);
        }
        callBack && callBack();
    }, [searchParams, callBack]);

    return { data, error };
};
