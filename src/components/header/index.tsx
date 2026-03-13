import { FaHome } from 'react-icons/fa';

export function Header() {
    return (
        <div className="flex h-20 items-center bg-white text-white p-2 gap-4">
            <FaHome className="h-10 w-10 text-black" />
            <h1 className="text-black font-bold text-4xl">Utilitários Online</h1>
        </div>
    )
}