import "../globals.css";
import imageInput2 from "../../public/Group 2 (3).png";
import imageInput from "../../public/Frame 2 (4).png";
import Image from "next/image";
const Landing = () => {
  return (
    <>
      <section className="section3">
        <main className="flex items-center justify-center">
          <div>
          <h1 className="text-[40px] ">A massive Library of <br /> free 3D shapes</h1>
          <p className="text-[23px] mt-[30px] w-[550px] mb-[20px]">Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Tenetur neque possimus accusantium.
          Minus eos, ullam nisi facere voluptatibus magnam inventore temporibus,
          sequi quia ab sit, numquam ex totam. Nobis, blanditiis!</p> 
          <div>
          <Image className="w-[200px]" src={imageInput} alt="" />
          </div>
          </div>
           <div>
          <Image src={imageInput2} alt="" />
        </div>
        </main>
      </section>
    </>
  );
};

export default Landing;
