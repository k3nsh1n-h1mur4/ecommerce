function MyButton () {
  return (
    <div>
    <button className="text-3xl bg-amber-800 rounded-full border-2 px-4 py-6">
      Click me
    </button>
    </div>
  );
}

export default function Card() {
  return ( 
    <div className="flex items-center justify-center text-red-500 flex-col">
    <h3>Card Component</h3>
    <span className="text-9xl">Enviar</span>
    <MyButton />
    </div>
  );
}

