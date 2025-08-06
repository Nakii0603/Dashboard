export default function PageNotFound() {
  const route = () => {
    window.open("https://fizzpoint.mn", "_self");
  };

  return (
    <div
      onClick={route}
      className="fixed inset-0 flex flex-col items-center justify-evenly p-8 bg-black"
    >
      <p className="font-semibold cursor-pointer text-center text-[40px] text-white max-sm:text-[20px]">
        <span className="text-[#0025FF] underline underline-offset-2">
          Fizzpoint.mn
        </span>{" "}
        <span>нэвтэрч, бөглөөгөө бүртгүүлээрэй!</span>
      </p>
      <div className="max-w-[800px] w-full h-[300px] relative">
        <div className="backgroundimg relative h-full w-full">
          <img
            className="absolute w-[120px] left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            src="/new/pepn.png"
            alt=""
          />
        </div>
      </div>
      <div className="max-w-[500px] flex justify-center">
        <img src="/new/pepsi.png" alt="" />
      </div>
    </div>
  );
}
