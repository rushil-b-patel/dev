import Image from "next/image";
import SocialMedia from "@/components/SocialMedia";

export default function Intro() {
    return (
        // mb-4 matches the trailing py-4 of the list sections, so every gap above a section title is equal.
        <div className="mb-4">
            <div className="flex flex-wrap justify-between gap-y-2">
                {/* Mobile: `contents` frees the role row to wrap under the photo at full width. */}
                <div className="contents md:flex md:flex-col md:gap-2">
                    {/* Real spaces: crawlers don't see CSS-only spacing. */}
                    <h1 className="text-2xl md:text-4xl font-medium leading-tight tracking-tight">
                        <span className="block md:inline">Rushil</span>{" "}
                        <span className="block md:inline">Bhaveshkumar</span>{" "}
                        <span className="block md:inline">Patel</span>
                    </h1>
                    <div className="order-last md:order-none w-full flex items-center justify-between">
                        <p className="md:text-lg whitespace-nowrap">Full Stack Engineer</p>
                        <SocialMedia />
                    </div>
                </div>
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-xl border border-rule overflow-hidden shrink-0 bg-surface">
                    <Image src="/profile.jpg" alt="Rushil Patel" width={112} height={112} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-[filter] duration-500" preload />
                </div>
            </div>
            <div className="flex flex-col gap-1.5 mt-8 md:mt-0">
                <p>
                    Engineering at <a href="https://www.odoo.com" className="writing-link" target="_blank" rel="noopener noreferrer"><b>Odoo</b></a> - Building the tools people use to build their website.
                </p>
                <p>JS, Python, Java - whatever ships the feature.</p>
                <p>Curious about System servers, Databases & AI that builds.</p>
                <p>Breaking, Scaling, & Compounding <b>: )</b></p>
            </div>
        </div>
    );
}
