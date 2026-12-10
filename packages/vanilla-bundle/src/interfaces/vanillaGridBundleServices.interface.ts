import type {
  BackendUtilityService,
  CollectionService,
  ExtensionService,
  ExtensionUtility,
  FilterService,
  GridEventService,
  GridService,
  GridStateService,
  HeaderGroupingService,
  PaginationService,
  ResizerService,
  RxJsFacade,
  SharedService,
  SortService,
  TranslaterService,
  TreeDataService,
} from '@slickgrid-universal/common';
import type { EventPubSubService } from '@slickgrid-universal/event-pub-sub';

import type { UniversalContainerService } from '../services/universalContainer.service.js';

/** Optional services that can be provided to the Grid Bundle constructor, typically only used for Unit Testing with Mocked/Stub Services */
export interface VanillaGridBundleServices {
  backendUtilityService?: BackendUtilityService;
  collectionService?: CollectionService;
  eventPubSubService?: EventPubSubService;
  extensionService?: ExtensionService;
  extensionUtility?: ExtensionUtility;
  filterService?: FilterService;
  gridEventService?: GridEventService;
  gridService?: GridService;
  gridStateService?: GridStateService;
  headerGroupingService?: HeaderGroupingService;
  paginationService?: PaginationService;
  resizerService?: ResizerService;
  rxjs?: RxJsFacade;
  sharedService?: SharedService;
  sortService?: SortService;
  treeDataService?: TreeDataService;
  translaterService?: TranslaterService;
  universalContainerService?: UniversalContainerService;
}
