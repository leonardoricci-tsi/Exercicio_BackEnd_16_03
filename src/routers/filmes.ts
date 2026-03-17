import {Router, Request, Response} from "express";
import { Filme } from "../models/filme";

const router = Router();

let filmes: Filme[] = [
    {id: 1, titulo: "Invocação do Mal", diretor: "James Wan", ano: 2015, assistido: false},
    {id: 1, titulo: "Invocação do Mal 2", diretor: "James Wan", ano: 2018, assistido: false},
];

router.get("/",(req:Request, res: Response)=>{
    res.json(filmes)
})

router.get("/:id",(req: Request, res: Response)=>{
    const id = Number(req.params.id);

    const filme = filmes.find(t => t.id == id);

    if(!filme) {
        return res.status(404).json({erro: "Filme não encontrada"});
    }
    res.json(filme);
})

router.post("/", (req: Request, res: Response) => {
    const { id,titulo, diretor, ano, assistido } = req.body;

    const novoFilme: Filme = {
        id,
        titulo,
        diretor,
        ano,
        assistido: assistido || false
    };

    filmes.push(novoFilme);
    res.status(201).json(novoFilme);
});


router.put("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { titulo, diretor, ano, assistido } = req.body;

    const index = filmes.findIndex(f => f.id === id);

    if (index === -1 ) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }

    filmes[index] = {
        id, 
        titulo: titulo !== undefined ? titulo : filmes[index].titulo,
        diretor: diretor !== undefined ? diretor : filmes[index].diretor,
        ano: ano !== undefined ? ano : filmes[index].ano,
        assistido: assistido !== undefined ? assistido : filmes[index].assistido
    };

    res.json(filmes[index]);
});

router.delete("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const filmeExiste = filmes.find(f => f.id === id);

    if (!filmeExiste) {
        return res.status(404).json({ erro: "Filme não encontrado para exclusão" });
    }

    filmes = filmes.filter(f => f.id !== id);

    res.status(200).json({ mensagem: `Filme com ID ${id} foi removido com sucesso.` });
});

export default router;
