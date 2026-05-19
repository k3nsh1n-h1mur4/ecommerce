import './App.css'
import Card from './components/Card.tsx';


export default function App() {
	return (
		<>
    <div className="bg-amber-100 flex items-center justify-aroun gap-3 flex-col">
	 		<h1 className="text-3xl font-bold">React</h1>
	 		<div>
	 			<img className="w-14 h-14" src="../public/aguachilecamaron.jpeg" alt="aguachile" className="w-4 h-4" />
	 		</div>
	 		<div>
	 			<span className="text-blue-300">Image</span>
	 		</div>
	 			<img className="w-14 h-14" src="../public/tortacamaron.jpeg" alt="aguachile" />
		</div>
		<div className="bg-red-200">
		<Card />
		</div>
		</>
	);
}

