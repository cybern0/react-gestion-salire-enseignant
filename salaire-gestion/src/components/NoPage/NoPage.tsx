import {Link} from 'react-router-dom';
export default function NoPage(){
    return (
        <div className="bg-white">
            <h1 className="text-black">404 Not Found</h1>
            <article className="text-red-300">Retournez à l'acceuil<br/><Link className='font-bold' to="/">Home</Link></article>
        </div>
    );
}