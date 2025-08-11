
import React from "react";

class CicloDeVida extends React.Component{

    constructor(props){
        super(props)
        this.state = {
            contador: 0
        }
        console.log("Componente creado")
    }

    componentDidMount(){
        console.log("Se ejecuta cuando el componente se encuentra montado");
    }

    componentDidUpdate(){
        console.log("Se ejecuta después de cada actualización del componente")
    }

    componentWillUnmount(){
        console.log("Se ejecuta antes de eliminar el componente")
    }

    aumentar = () => {
        this.setState({contador: this.state.contador + 1})
    }

    render() {
        return (
            <div>
                <h2>Ciclo de Vida</h2>
                <p>Contador: {this.state.contador}</p>
                <button onClick={this.aumentar}>Aumentar</button>
            </div>
        )
    }

}
export default CicloDeVida