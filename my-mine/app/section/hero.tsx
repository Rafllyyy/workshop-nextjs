import Image from "next/image";
export default function Hero(){
    return(
        <div>
            <div className="w-full flex flex-col items-center pt-10 gap-y-4">
            <Image 
            src="https://rm.id/images/berita/med/king-mu-merangsek-naik_286838.jpg"
            alt="Hero"
            width={400}
            height={400}
            className="w-72 h-72 rounded-full"
            />
            <h1 className="font-bold text-xl">KING MU</h1>
            <p className="w-full max-w-xl text-center">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo illo ullam rerum est culpa vero quo. Earum, veritatis asperiores nobis neque qui itaque, aspernatur cumque molestias, totam quibusdam dolor mollitia.</p>
            </div>
        </div>
    );
}