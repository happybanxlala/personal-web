'use client';
import { useRouter } from "next/navigation";

export default function NotFound() {
    console.log('404');
    useRouter().push('/circle-trek/taiwan');

    return null;
}