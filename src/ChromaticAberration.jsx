import ChromaticAberrationEffect from './effects/ChromaticAberrationEffect';

export default function ChromaticAberration(props)
{
    const effect = new ChromaticAberrationEffect(props)
    
    return <primitive ref={ props.ref } object={ effect } />
}