import { Pet } from '../types';

interface FormProps {
  dadosIniciais?: Pet;
  aoEnviar: (dados: Omit<Pet, 'id'>) => void;
}

export default function Form({ dadosIniciais, aoEnviar }: FormProps) {
  // Aqui você criaria os inputs controlados
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input type="text" placeholder="Nome do Pet" defaultValue={dadosIniciais?.nome} />
      <button type="submit">Salvar</button>
    </form>
  );
}