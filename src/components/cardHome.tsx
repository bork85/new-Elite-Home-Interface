import { Button } from './UI/button';

export function CardHome() {
    return (
        <div className="flex flex-col items-center justify-center w-full h-full">
            <img src="" alt="" />
            <div>
                <h3>Card Title</h3>
                <p>Card description goes here.</p>
                <Button onClick={() => console.log('Button clicked!')}>Learn More</Button>
            </div>
        </div>
    )
}