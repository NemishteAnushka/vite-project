// Greet should render the text hello and if name is passed into the component
// It should render hello followed by the name

import { render,screen } from "@testing-library/react"
import Greet from "../component/Greet"

test('Greet renders correctly',()=>{
    render(<Greet />)
    const textElement = screen.getByText(/hello/i)
    expect(textElement).toBeInTheDocument()
})

test('Greet render with a name',()=>{
    render(<Greet name = "Anushka"/>)
    const textElement = screen.getByText(/Hello Anushka/i)
    expect(textElement).toBeInTheDocument()
})