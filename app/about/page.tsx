import "../globals.css";
import imageInput2 from "../../public/Frame 6.png";
import imageInput from "../../public/Frame 2 (3).png";
import Image from "next/image";
const Home = () => {
  return (
    <>
      <section className="section2">
        <main className="main">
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
          <Image className="w-[480px] h-[400px]" src={imageInput2} alt="" />
        </div>
        </main>
      </section>
    </>
  );
};

export default Home;
