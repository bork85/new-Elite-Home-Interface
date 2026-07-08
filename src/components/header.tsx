import { useAuth } from '@/providers/authProvider';
import { Button } from './UI/button';

export function Header() {
    const {user} = useAuth();
    return (
        <header className="absolute w-full h-19.5 bg-transparent text-black-blue py-4 px-6 md:px-15 flex items-center justify-between">
            <h3 className="text-xl font-bold">Elite Home</h3>
            {!user 
                ? (<Button onClick={() => console.log('Button clicked!')}>Login</Button>) 
                : (<Button onClick={() => console.log('Button clicked!')}>Logout</Button>)
            }
        </header>
    )
}