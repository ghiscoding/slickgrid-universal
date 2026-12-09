import { Filters } from './filters/index.js';
import type { Column, EmptyWarning, GridOption, RowDetailView, TreeDataOption } from './interfaces/index.js';

export const PluginFlagMappings: Map<string, keyof GridOption> = new Map<string, keyof GridOption>([
  ['ExcelExportService', 'enableExcelExport'],
  ['FormulaService', 'enableFormulas'],
  ['PdfExportService', 'enablePdfExport'],
  ['TextExportService', 'enableTextExport'],
  ['CompositeEditorComponent', 'enableCompositeEditor'],
  ['RowDetailView', 'enableRowDetailView'],
]);

/** Global Grid Options Defaults */
export const GlobalGridOptions: Partial<GridOption> = {
  alwaysShowVerticalScroll: true,
  autoEdit: false,
  asyncEditorLoading: false,
  autoFitColumnsOnFirstLoad: true,
  autoParseInputFilterOperator: true,
  autoResize: {
    applyResizeToContainer: true,
    autoHeight: true,
    autoHeightRecalcRow: 100,
    calculateAvailableSizeBy: 'window',
    bottomPadding: 20,
    minHeight: 250,
    minWidth: 300,
    rightPadding: 0,
  },
  cellHighlightCssClass: 'slick-cell-modified',
  checkboxSelector: {
    cssClass: 'slick-cell-checkboxsel',
    width: 40,
  },
  columnGroupSeparator: ' - ',
  columnPicker: {
    hideForceFitButton: false,
    hideSyncResizeButton: true,
    headerColumnValueExtractor: pickerHeaderColumnValueExtractor,
  },
  cellMenu: {
    autoAdjustDrop: true,
    autoAlignSide: true,
    hideCloseButton: true,
    hideCommandSection: false,
    showBulletWhenIconMissing: true,
  },
  compositeEditorOptions: {
    labels: {
      cancelButtonKey: 'CANCEL',
      cloneButtonKey: 'CLONE',
      resetEditorButtonTooltipKey: 'RESET_INPUT_VALUE',
      resetFormButtonKey: 'RESET_FORM',
      massSelectionButtonKey: 'APPLY_TO_SELECTION',
      massSelectionStatusKey: 'X_OF_Y_MASS_SELECTED',
      massUpdateButtonKey: 'APPLY_MASS_UPDATE',
      massUpdateStatusKey: 'ALL_X_RECORDS_SELECTED',
      saveButtonKey: 'SAVE',
    },
  },
  contextMenu: {
    autoAdjustDrop: true,
    autoAlignSide: true,
    hideCloseButton: true,
    hideCommandSection: false,
    hideMenuOnScroll: true,
    showBulletWhenIconMissing: true,
  },
  customFooterOptions: {
    dateFormat: 'YYYY-MM-DD, hh:mm a',
    hideRowSelectionCount: false,
    hideTotalItemCount: false,
    hideLastUpdateTimestamp: true,
    footerHeight: 25,
    leftContainerClass: 'col-xs-12 col-sm-5',
    rightContainerClass: 'col-xs-6 col-sm-7',
    metricSeparator: '|',
    metricTexts: {
      itemsKey: 'ITEMS',
      ofKey: 'OF',
      itemsSelectedKey: 'ITEMS_SELECTED',
    },
  },
  customTooltip: {
    tooltipTextMaxLength: 700,
    maxWidth: 500,
  },
  dataView: {
    // when enabled, this will preserve the row selection even after filtering/sorting/grouping
    syncGridSelection: {
      preserveHidden: false,
      preserveHiddenOnSelectionChange: true,
    },
    syncGridSelectionWithBackendService: false, // but disable it when using backend services
  },
  datasetIdPropertyName: 'id',
  defaultFilter: Filters.input,
  defaultBackendServiceFilterTypingDebounce: 500,
  enableFilterTrimWhiteSpace: false, // do we want to trim white spaces on all Filters?
  enableFormattedDataCache: false, // pre-format and cache cell values for export performance
  formattedDataCacheBatchSize: 300, // max rows per animation frame (safety cap)
  formattedDataCacheFrameBudgetMs: 8, // ms of main-thread time allowed per animation frame (~half of 60fps budget)
  defaultFilterPlaceholder: '🔎︎',
  defaultFilterRangeOperator: 'RangeInclusive',
  defaultColumnSortFieldId: 'id',
  draggableGrouping: {
    hideToggleAllButton: false,
    toggleAllButtonText: '',
    dropPlaceHolderTextKey: 'DROP_COLUMN_HEADER_TO_GROUP_BY',
  },
  editable: false,
  editorNavigateOnArrows: false,
  editorTypingDebounce: 450,
  filterTypingDebounce: 0,
  enableEmptyDataWarningMessage: true,
  emptyDataWarning: {
    className: 'slick-empty-data-warning',
    messageKey: 'EMPTY_DATA_WARNING_MESSAGE',
    leftViewportMarginLeft: '40%',
    rightViewportMarginLeft: '40%',
    pinnedLeftViewportMarginLeft: '0px',
    pinnedRightViewportMarginLeft: '40%',
  } as unknown as EmptyWarning,
  enableAutoResize: true,
  enableAutoSizeColumns: true,
  enableCellNavigation: false,
  enableColumnPicker: true,
  enableColumnReorder: true,
  enableColumnResizeOnDoubleClick: true,
  enableContextMenu: true,
  enableGridMenu: true,
  enableHeaderMenu: true,
  enableMouseHoverHighlightRow: true,
  enableSorting: true,
  enableTextSelectionOnCells: true,
  explicitInitialization: true,
  excelExportOptions: {
    addGroupIndentation: true,
    autoDetectCellFormat: true,
    exportWithFormatter: false,
    filename: 'export',
    format: 'xlsx',
    groupingColumnHeaderTitle: 'Group By',
    groupCollapsedSymbol: '⮞',
    groupExpandedSymbol: '⮟',
    groupingAggregatorRowText: '',
    sanitizeDataExport: true,
  },
  pdfExportOptions: {
    addGroupIndentation: true,
    exportWithFormatter: false,
    filename: 'export',
    pageOrientation: 'portrait',
    pageSize: 'a4',
    fontSize: 10,
    headerFontSize: 11,
    includeColumnHeaders: true,
    htmlDecode: true,
    sanitizeDataExport: true,
    groupingColumnHeaderTitle: 'Group By',
    groupCollapsedSymbol: '+',
    groupExpandedSymbol: '-',
    groupingAggregatorRowText: '',
    repeatHeadersOnEachPage: true,
  },
  textExportOptions: {
    delimiter: ',',
    exportWithFormatter: false,
    filename: 'export',
    format: 'csv',
    groupingColumnHeaderTitle: 'Group By',
    groupingAggregatorRowText: '',
    sanitizeDataExport: true,
    useUtf8WithBom: true,
  },
  eventNamingStyle: 'lowerCase',
  forceFitColumns: false,
  gridMenu: {
    dropSide: 'left',
    commandLabels: {
      clearAllFiltersCommandKey: 'CLEAR_ALL_FILTERS',
      clearAllSortingCommandKey: 'CLEAR_ALL_SORTING',
      clearPinningCommandKey: 'CLEAR_ALL_PINNING',
      exportCsvCommandKey: 'EXPORT_TO_CSV',
      exportExcelCommandKey: 'EXPORT_TO_EXCEL',
      exportPdfCommandKey: 'EXPORT_TO_PDF',
      exportTextDelimitedCommandKey: 'EXPORT_TO_TAB_DELIMITED',
      refreshDatasetCommandKey: 'REFRESH_DATASET',
      toggleDarkModeCommandKey: 'TOGGLE_DARK_MODE',
      toggleFilterCommandKey: 'TOGGLE_FILTER_ROW',
      togglePreHeaderCommandKey: 'TOGGLE_PRE_HEADER_ROW',
    },
    hideForceFitButton: false,
    hideSyncResizeButton: true,
    menuWidth: 16,
    resizeOnShowHeaderRow: true,
    showBulletWhenIconMissing: true,
    headerColumnValueExtractor: pickerHeaderColumnValueExtractor,
  },
  headerMenu: {
    autoAlign: true,
    autoAlignOffset: 4,
    minWidth: 140,
  },
  ignoreAccentOnStringFilterAndSort: false,
  multiColumnSort: true,
  numberedMultiColumnSort: true,
  tristateMultiColumnSort: false,
  sortColNumberInSeparateSpan: true,
  suppressActiveCellChangeOnEdit: false,
  pagination: {
    pageSizes: [10, 15, 20, 25, 30, 40, 50, 75, 100],
    pageSize: 25,
    totalItems: 0,
  },
  rowDetailView: {
    collapseAllOnSort: true,
    cssClass: 'detail-view-toggle',
    panelRows: 1,
    keyPrefix: '__',
    useRowClick: false,
    saveDetailViewOnScroll: false,
  } as RowDetailView,
  headerRowHeight: 35,
  rowHeight: 35,
  topPanelHeight: 30,
  translationNamespaceSeparator: ':',
  resetFilterSearchValueAfterOnBeforeCancellation: true,
  resizeByContentOnlyOnFirstLoad: true,
  resizeByContentOptions: {
    alwaysRecalculateColumnWidth: false,
    formatterPaddingWidthInPx: 0,
    includeHeaderWidth: false,
    sampleSize: 1000,
    singleColumnSampleSize: 5000,
  },
  treeDataOptions: {
    exportIndentMarginLeft: 5,
    exportIndentationLeadingChar: '͏͏͏͏͏͏͏͏͏·',
  } as unknown as TreeDataOption,
};

/**
 * After a deep `extend()` of the grid options, make sure that command visibility (`hideCommands`) and export menu format (`menuFormats`) lists
 * replace the defaults instead of being merged by array index. The user grid options win over the optional fallback options (e.g. a global config).
 * @param {GridOption} merged - grid options after the deep merge, this object will be modified
 * @param {GridOption} gridOptions - user grid options
 * @param {GridOption} [fallback] - optional options to use when the user grid options don't define these lists
 */
export function replaceMergedGridOptionArrays(merged: GridOption, gridOptions: GridOption, fallback?: Partial<GridOption>): void {
  for (const menu of ['gridMenu', 'contextMenu', 'headerMenu'] as const) {
    const commands = gridOptions[menu]?.hideCommands ?? fallback?.[menu]?.hideCommands;
    if (commands && merged[menu]) {
      Object.assign(merged[menu], { hideCommands: [...commands] });
    }
  }
  const menuFormats = gridOptions.textExportOptions?.menuFormats ?? fallback?.textExportOptions?.menuFormats;
  if (menuFormats && merged.textExportOptions) {
    merged.textExportOptions.menuFormats = [...menuFormats];
  }
}

/**
 * Value Extractor for both ColumnPicker & GridMenu Picker
 * when using Column Header Grouping, we'll prefix the column group title
 * else we'll simply return the column name title
 */
function pickerHeaderColumnValueExtractor(column: Column, gridOptions?: GridOption) {
  let colName = column?.columnPickerLabel ?? column?.name ?? '';
  if (colName instanceof HTMLElement || colName instanceof DocumentFragment) {
    colName = colName.textContent || '';
  }
  const headerGroup = column?.columnGroup || '';
  const columnGroupSeparator = gridOptions?.columnGroupSeparator ?? ' - ';
  if (headerGroup) {
    return headerGroup + columnGroupSeparator + colName;
  }
  return colName;
}
