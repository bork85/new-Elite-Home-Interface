import { useAuth } from '@/providers/authProvider';
import { Button } from './UI/button';

export function Header() {
    const {user} = useAuth();
    const path = window.location.pathname
    return (
        <header className="absolute top-0 left-0 right-0 w-full h-19.5 z-50 bg-transparent text-black-blue py-4 px-6 md:px-15 flex items-center justify-between">
            <h3 className={`text-xl font-bold ${path === '/' ? 'text-white' : 'text-black-blue'}`}>Elite Home</h3>
            {!user 
                ? (<Button onClick={() => console.log('Button clicked!')}>Login</Button>) 
                : (<Button onClick={() => console.log('Button clicked!')}>Logout</Button>)
            }
        </header>
    )
}