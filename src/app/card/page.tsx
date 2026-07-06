import Image from "next/image"
import manImg from "../../../public/man.png"
import girlImg from "../../../public/girl.png"
import gamerImg from "../../../public/gamer.png"


export default function CardPage() {
    const TESTIMONIALS = [
        { name: "Weam Hassan", role: "Software Engineer", img: manImg },
        { name: "Anas Weam", role: "Software Engineer", img: gamerImg },
        { name: "Maryam Weam", role: "Software Engineer", img: girlImg },
    ];
    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {TESTIMONIALS.map((user) => (
                    <div
                        key={user.name}
                        className="flex flex-col w-full max-w-sm border border-slate-100 rounded-xl p-6 gap-2 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                        <div className="flex items-start gap-4">
                            <Image
                                src={user.img}
                                alt="User Image"
                                width={64}
                                height={64}
                                className="rounded-full">

                            </Image>
                            <div className="flex flex-col">
                                <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                                <h2 className="text-sm text-slate-500">{user.role}</h2>
                            </div>
                        </div>


                        <p className="text-sm text-slate-600 mt-4">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officiis nobis voluptas quibusdam, tempora nesciunt provident quo dignissimos facilis reprehenderit? Saepe repellendus at labore repudiandae ipsam! Laudantium repudiandae quo vero eligendi?</p>
                    </div>
                ))}

            </div>
        </main>
    )
}

