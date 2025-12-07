import React from "react";

const PaginationControls = ({ page, totalPages, onPageChange }) => {
  const disablePrev = page <= 1;
  const disableNext = page >= totalPages;

  return (
    <div className="pagination">
      <button
        disabled={disablePrev}
        onClick={() => !disablePrev && onPageChange(page - 1)}
      >
        Previous
      </button>
      <span>
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </span>
      <button
        disabled={disableNext}
        onClick={() => !disableNext && onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default PaginationControls;

