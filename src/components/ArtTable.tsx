import { useEffect, useRef, useState } from "react";
import { DataTable } from "primereact/datatable";
import type { DataTablePageEvent } from "primereact/datatable";
import { Column } from "primereact/column";
import { OverlayPanel } from "primereact/overlaypanel";

import type { Artwork } from "../types/artwork";
import { fetchArtworks } from "../api/artworks";
import SelectionOverlay from "./SelectionOverlay";

export default function ArtTable() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(1);
  const rows = 12;

  // persistent selection (ONLY IDS)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const overlayRef = useRef<OverlayPanel>(null);
  const firstEntry = (page - 1) * rows + 1;
  const lastEntry = Math.min(page * rows, artworks.length);

  useEffect(() => {
    loadData(page);
  }, [page]);

  const loadData = async (pageNum: number) => {
    const res = await fetchArtworks(pageNum);
    setArtworks(res.data);
    setTotalRecords(res.pagination.total);
  };

  // checkbox selection
  const onSelectionChange = (e: DataTableSelectionChangeEvent) => {
    const pageSelectedIds = new Set<number>(
      (e.value as Artwork[]).map((row) => row.id),
    );

    setSelectedIds((prev) => {
      const updated = new Set(prev);

      // remove unchecked rows from current page
      artworks.forEach((row) => {
        if (!pageSelectedIds.has(row.id)) {
          updated.delete(row.id);
        }
      });

      // add newly checked rows
      pageSelectedIds.forEach((id) => updated.add(id));

      return updated;
    });
  };

  // server-side pagination
  const onPageChange = (e: DataTablePageEvent) => {
    const newPage = Math.floor(e.first / e.rows) + 1;
    setPage(newPage);
  };

  // rehydrate selection for current page
  const selectedRows = artworks.filter((row) => selectedIds.has(row.id));

  return (
    <>
      <div style={{ marginBottom: "0.5rem", fontWeight: 500 }}>
        Selected: {selectedIds.size} rows
      </div>

      <OverlayPanel ref={overlayRef}>
        <SelectionOverlay
          artworks={artworks}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
        />
      </OverlayPanel>

      <DataTable
        value={artworks}
        dataKey="id"
        paginator
        lazy
        rows={rows}
        totalRecords={totalRecords}
        first={(page - 1) * rows}
        onPage={onPageChange}
        selection={selectedRows}
        onSelectionChange={onSelectionChange}
        paginatorTemplate="CurrentPageReport PrevPageLink PageLinks NextPageLink"
        currentPageReportTemplate={`Showing ${firstEntry} to ${lastEntry} of ${artworks.length} entries`}
      >
        <Column selectionMode="multiple" style={{ width: "3rem" }} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place of Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
    </>
  );
}
