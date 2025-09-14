import Image from "next/image"
import Link from "next/link"

export const Logo = () => {

    return (
        
        <Link href='/' title="Página Inicial">
            <Image
                src='/logo.jpg'
                alt="Logo Site"
                width={40}
                height={32}
            />
        </Link>
    )
} 