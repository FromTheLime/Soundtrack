import { Mood } from "./mood"

export const MOODS: Mood[] = [
    { id: 'feliz', rotulo: 'Feliz', cor: 'bg-yellow-400' , emoji:'😁', busca:['Bruno Mars', 'Dua Lipa', 'Earth, wind & fire', 'Pharrell Williams', 'Jorge Ben Jor', 'Michael Jackson'] },
    { id: 'melancolico', rotulo: 'Melancólico', cor: 'bg-blue-950' , emoji:'😞', busca:['Gothic Rock', 'Doom Metal', 'BB King', 'Muddy Waters'] },
    { id: 'revoltado', rotulo: 'Revoltado', cor: 'bg-red-700' , emoji:'😤', busca:['Racionais MCs', 'Ramones', 'Sex Pistols', 'The Clash', 'Fabio Brazza', 'Major RD', 'Roots Reggae'] },
    { id: 'focado', rotulo: 'Focado', cor: 'bg-cyan-800' , emoji:'🎯', busca:['Nujabes', 'Brian Eno', 'Ludovico Einaudi', 'Johann Sebastian Bach'] },
    { id: 'energetico', rotulo: 'Energético', cor: 'bg-orange-400' , emoji:'😆', busca:['Kavinsky', 'Power Metal', 'Eurodance', 'Funk Carioca', 'Sabaton', 'Angra'] },
    { id: 'nostalgico', rotulo: 'Nostálgico', cor: 'bg-fuchsia-700' , emoji:'🔄️', busca:['Macintosh Plus', 'Tim Maia', 'Classic Rock', 'MPB'] },
    { id: 'apaixonado', rotulo: 'Apaixonado', cor: 'bg-red-500' , emoji:'😍', busca:['Tom Jobim', 'Dream Pop', 'Soft Rock', 'rhythm and blues', 'João Gilberto'] },
    { id: 'desiludido', rotulo: 'Desiludido', cor: 'bg-red-950' , emoji:'💔', busca:['Marília Mendonça', 'American Football', 'Erykah Badu', 'Henrique & Juliano', 'los panchos'] },
    { id: 'calmo', rotulo: 'Calmo', cor: 'bg-sky-500' , emoji:'😮‍💨', busca:['Nick Drake', 'Chet Baker', 'Dave Brubeck', 'Jinsang'] },
    { id: 'surpresa', rotulo: 'Me surpreenda', cor: 'bg-slate-400' , emoji:'❔', busca:[] }
]