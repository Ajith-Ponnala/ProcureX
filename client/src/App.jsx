
import { useState } from 'react'
import Button from './components/ui/Button'

function App() {
    const [count, setCount] = useState(0)

    function handleIncrement() {
        setCount(previousCount => previousCount + 1)
    }

    function handleReset() {
        setCount(0)
    }

    return (
        <main className="min-h-screen flex items-center justify-center px-6">

            <div className="max-w-2xl text-center">

                <h1 className="text-5xl font-bold text-secondary">
                    Procure<span className="text-primary">X</span>
                </h1>

                <h2 className="mt-4 text-2xl font-semibold">
                    Smarter Procurement. Better Decisions.
                </h2>

                <p className="mt-4 text-muted leading-relaxed">
                    A smart enterprise procurement management
                    platform for companies and educational
                    institutions.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">

                    <Button onClick={handleIncrement}>
                        Create Request
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={handleReset}
                    >
                        Reset
                    </Button>

                    <Button
                        variant="danger"
                        disabled={count === 0}
                        onClick={handleReset}
                    >
                        Delete All
                    </Button>

                </div>

                <p className="mt-6 text-lg font-medium">
                    Total Requests: {count}
                </p>

            </div>

        </main>
    )
}

export default App
