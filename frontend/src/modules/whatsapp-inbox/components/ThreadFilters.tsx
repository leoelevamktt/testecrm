export function ThreadFilters() {
  return (
    <div>
      <input placeholder="Buscar por nome, telefone ou empresa" />
      <select>
        <option>Não lidas</option>
        <option>Responsável</option>
        <option>Estágio</option>
        <option>Tags</option>
      </select>
    </div>
  );
}
