"use client"
import Input from "./Input";
import Button from "./Button";
import Map from "./Map"

export default function GetInTouch() {
    return (
    <section className="w-full py-12 px-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
        <div className="md:w-2/5 space-y-6">
            <h2 className="text-xl font-bold text-gray-800">GET IN TOUCH</h2>
            <h2 className="text-xl font-bold">Stay <span className="text-orange-400">Connected</span></h2>
            <p className="text-gray-800">
                Receive the latest updates about our doctors, services and health tips.
            </p>
            <form className="flex w-full max-w-md">
            <Input
            id="email"
            type="email"
            name="email"
            placeholder="Your email"
            variant="email"
            className='flex-grow'
            required
            />
            <Button type='submit' variant='orange'>Subscribe</Button>
            </form>
        </div>
        {/* <div className="md:w-1/2 flex justify-center mr-6"> */}
        <div className="md:w-2/5 flex justify-center">
            <Map />
        </div>
        </div>
    </section>
    )
}