// Páginas com intervalo
import { useState } from "react";
import { Pagination } from "relevo-ui";

export default function Demo() {
  const [page, setPage] = useState(4);
  return <Pagination count={12} page={page} onPageChange={setPage} />;
}
