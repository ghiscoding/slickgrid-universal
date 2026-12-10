import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest';

import { EventPubSubService } from './eventPubSub.service.js';
import type { BasePubSubService } from './types/basePubSubService.interface.js';

describe('EventPubSub Service', () => {
  let service: EventPubSubService;
  let divContainer: HTMLDivElement;

  beforeEach(() => {
    divContainer = document.createElement('div');
    service = new EventPubSubService(divContainer);
    service.eventNamingStyle = 'camelCase';
  });

  afterEach(() => {
    service.unsubscribeAll();
    service?.dispose();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
    expect(service.elementSource).toBeTruthy();
  });

  it('should be able to change the service element source afterward', () => {
    const div = document.createElement('div');
    div.className = 'test';
    service.elementSource = div;

    expect(service.elementSource).toEqual(div);
  });

  describe('publish method', () => {
    afterEach(() => {
      service.unsubscribeAll();
    });

    it('should call publish method and expect "dispatchCustomEvent" and "getEventNameByNamingConvention" to be called', () => {
      const dispatchSpy = vi.spyOn(service, 'dispatchCustomEvent');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');

      const publishResult = service.publish('onClick', { name: 'John' });

      expect(publishResult).toBeTruthy();
      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(dispatchSpy).toHaveBeenCalledWith('onClick', { name: 'John' }, false, true, undefined);
    });

    it('should call publish method and expect it to return it a simple boolean (without delay argument provided)', () => {
      const dispatchSpy = vi.spyOn(service, 'dispatchCustomEvent');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');

      const publishResult = service.publish('onClick', { name: 'John' });

      expect(publishResult).toBeTruthy();
      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(dispatchSpy).toHaveBeenCalledWith('onClick', { name: 'John' }, false, true, undefined);
    });

    it('should call publish method and expect it to return it a boolean in a Promise when a delay is provided', async () => {
      const dispatchSpy = vi.spyOn(service, 'dispatchCustomEvent');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');

      const publishResult = await service.publish('onClick', { name: 'John' }, 1);

      expect(publishResult).toBeTruthy();
      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(dispatchSpy).toHaveBeenCalledWith('onClick', { name: 'John' }, false, true, undefined);
    });

    it('should define a different event name styling and expect "dispatchCustomEvent" and "getEventNameByNamingConvention" to be called', () => {
      const dispatchSpy = vi.spyOn(service, 'dispatchCustomEvent');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');

      service.eventNamingStyle = 'lowerCase';
      const publishResult = service.publish('onClick', { name: 'John' });

      expect(publishResult).toBeTruthy();
      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(dispatchSpy).toHaveBeenCalledWith('onclick', { name: 'John' }, false, true, undefined);
    });

    it('should call publish method with an externalize event callback and expect it to receive the custom event used by the pubsub', () => {
      const dispatchSpy = vi.spyOn(service, 'dispatchCustomEvent');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');

      const obj: any = { nativeEvent: null };
      const publishResult = service.publish('onClick', { name: 'John' }, undefined, (evt) => (obj.nativeEvent = evt));

      expect(obj.nativeEvent).toBeInstanceOf(CustomEvent);
      expect(publishResult).toBeTruthy();
      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(dispatchSpy).toHaveBeenCalledWith('onClick', { name: 'John' }, false, true, expect.any(Function));
    });

    it.each([0, false, ''])('should publish falsy data "%s" and expect subscribers to receive it as is', (data) => {
      const mockCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      service.publish('onClick', data);

      expect(mockCallback).toHaveBeenCalledWith(data);
    });

    it('should publish without data and expect subscribers to receive null', () => {
      const mockCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      service.publish('onClick');

      expect(mockCallback).toHaveBeenCalledWith(null);
    });
  });

  describe('subscribe method', () => {
    afterEach(() => {
      service.unsubscribeAll();
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(service.subscribedEventNames).toEqual(['onClick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('onClick', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called with kebabCase', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.eventNamingStyle = 'kebabCase';
      service.subscribe('onClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('on-click', { detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(service.subscribedEventNames).toEqual(['on-click']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('on-click', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });
    });
  });

  describe('subscribeEvent method', () => {
    afterEach(() => {
      service.unsubscribeAll();
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called with camelCase event name', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.eventNamingStyle = 'camelCase';
      const subscription = service.subscribeEvent('onDblClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onDblClick', { composed: true, detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['onDblClick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('onDblClick', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      subscription.unsubscribe();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should provide the original CustomEvent and preserve its cancellation', () => {
      const callback = vi.fn((event: CustomEvent<{ name: string }>) => event.preventDefault());
      const event = new CustomEvent('onClick', { cancelable: true, detail: { name: 'John' } });

      service.subscribeEvent('onClick', callback);
      const dispatchResult = divContainer.dispatchEvent(event);

      expect(callback).toHaveBeenCalledWith(event);
      expect(event.defaultPrevented).toBe(true);
      expect(dispatchResult).toBe(false);
    });

    it('should expose the original CustomEvent through the base service contract', () => {
      const baseService: BasePubSubService = service;
      const callback = vi.fn((event: CustomEvent<{ name: string }>) => {
        expectTypeOf(event).toEqualTypeOf<CustomEvent<{ name: string }>>();
        event.preventDefault();
      });
      const event = new CustomEvent('onClick', { cancelable: true, detail: { name: 'John' } });

      baseService.subscribeEvent?.('onClick', callback);
      const dispatchResult = divContainer.dispatchEvent(event);

      expect(callback).toHaveBeenCalledWith(event);
      expect(dispatchResult).toBe(false);

      baseService.unsubscribe('onClick', callback);
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called with lowerCase event name', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.eventNamingStyle = 'lowerCase';
      const subscription = service.subscribeEvent('onDblClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('ondblclick', { composed: true, detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['ondblclick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('ondblclick', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      subscription.unsubscribe();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called with lowerCase but without "on" Prefix', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.eventNamingStyle = 'lowerCaseWithoutOnPrefix';
      const subscription = service.subscribeEvent('onDblClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('dblclick', { composed: true, detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['dblclick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('dblclick', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      subscription.unsubscribe();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('keeps lowerCaseWithoutOnPrefix event names lowercase', () => {
      const callback = vi.fn();
      service.eventNamingStyle = 'lowerCaseWithoutOnPrefix';
      service.subscribeEvent('onDblClick', callback);

      divContainer.dispatchEvent(new CustomEvent('dblclick'));

      expect(callback).toHaveBeenCalledOnce();
    });

    it('keeps event prefixes intact with lowerCaseWithoutOnPrefix', () => {
      service.eventNamingStyle = 'lowerCaseWithoutOnPrefix';

      expect(service.getEventNameByNamingConvention('onDblClick', 'vue')).toBe('vuedblclick');
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called with kebabCase', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.eventNamingStyle = 'kebabCase';
      const subscription = service.subscribeEvent('onDblClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('on-dbl-click', { composed: true, detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['on-dbl-click']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('on-dbl-click', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      subscription.unsubscribe();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should call subscribe method and expect "addEventListener" and "getEventNameByNamingConvention" to be called with camelCaseWithExtraOnPrefix', () => {
      const addEventSpy = vi.spyOn(divContainer, 'addEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.eventNamingStyle = 'camelCaseWithExtraOnPrefix';
      const subscription = service.subscribeEvent('onDblClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onOnDblClick', { composed: true, detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['onOnDblClick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(addEventSpy).toHaveBeenCalledWith('onOnDblClick', expect.any(Function));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      subscription.unsubscribe();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('keeps event prefixes intact with camelCaseWithExtraOnPrefix', () => {
      service.eventNamingStyle = 'camelCaseWithExtraOnPrefix';

      expect(service.getEventNameByNamingConvention('onDblClick', 'vue')).toBe('vueonOnDblClick');
    });

    it('returns the input event name as is when the naming style is unknown', () => {
      service.eventNamingStyle = 'unknown' as any;

      expect(service.getEventNameByNamingConvention('onDblClick', 'vue')).toBe('onDblClick');
    });
  });

  describe('unsubscribe & unsubscribeAll method', () => {
    it('should unsubscribe an event with a listener and removeEventListener is called with the wrapped listener (not the original callback)', () => {
      const removeEventSpy = vi.spyOn(divContainer, 'removeEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(service.subscribedEventNames).toEqual(['onClick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });

      service.unsubscribe('onClick', mockCallback);
      expect(removeEventSpy).toHaveBeenCalledWith('onClick', expect.any(Function));
      expect(removeEventSpy).not.toHaveBeenCalledWith('onClick', mockCallback);
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should actually stop receiving events after unsubscribe (listener leak fix)', () => {
      const mockCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      service.unsubscribe('onClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));

      // must still be 1 — listener was truly removed
      expect(mockCallback).toHaveBeenCalledTimes(1);
    });

    it('keeps repeated subscriptions independently removable', () => {
      const mockCallback = vi.fn();
      const firstSubscription = service.subscribe('onClick', mockCallback);
      const secondSubscription = service.subscribe('onClick', mockCallback);

      firstSubscription.unsubscribe();
      divContainer.dispatchEvent(new CustomEvent('onClick'));
      expect(mockCallback).toHaveBeenCalledTimes(1);

      secondSubscription.unsubscribe();
      divContainer.dispatchEvent(new CustomEvent('onClick'));
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should be able to unsubscribe directly from the subscription and truly stop receiving events', () => {
      const removeEventSpy = vi.spyOn(divContainer, 'removeEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      const subscription = service.subscribe('onClick', mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(service.subscribedEventNames).toEqual(['onClick']);
      expect(service.subscribedEvents.length).toBe(1);
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });

      subscription.unsubscribe();
      expect(removeEventSpy).toHaveBeenCalledWith('onClick', expect.any(Function));
      expect(service.subscribedEvents.length).toBe(0);

      // fire again — should not trigger callback
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      expect(mockCallback).toHaveBeenCalledTimes(1);
    });

    it('should be able to provide an array of event to subscribe and be able to unsubscribeAll events', () => {
      const removeEventSpy = vi.spyOn(divContainer, 'removeEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();

      service.subscribe(['onClick', 'onDblClick'], mockCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['onClick', 'onDblClick']);
      expect(service.subscribedEvents.length).toBe(2);
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });

      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      divContainer.dispatchEvent(new CustomEvent('onDblClick', { detail: { name: 'Jane' } }));

      expect(mockCallback).toHaveBeenCalledTimes(3);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });
      expect(mockCallback).toHaveBeenCalledWith({ name: 'Jane' });

      service.unsubscribeAll();
      expect(removeEventSpy).toHaveBeenCalledWith('onClick', expect.any(Function));
      expect(removeEventSpy).toHaveBeenCalledWith('onDblClick', expect.any(Function));
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should be able to subscribe to multiple event and be able to unsubscribeAll events', () => {
      const removeEventSpy = vi.spyOn(divContainer, 'removeEventListener');
      const getEventNameSpy = vi.spyOn(service, 'getEventNameByNamingConvention');
      const mockCallback = vi.fn();
      const mockDblCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      service.subscribe('onDblClick', mockDblCallback);
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));

      expect(getEventNameSpy).toHaveBeenCalledWith('onClick', '');
      expect(getEventNameSpy).toHaveBeenCalledWith('onDblClick', '');
      expect(service.subscribedEventNames).toEqual(['onClick', 'onDblClick']);
      expect(service.subscribedEvents.length).toBe(2);
      expect(mockCallback).toHaveBeenCalledTimes(1);
      expect(mockCallback).toHaveBeenCalledWith({ name: 'John' });

      divContainer.dispatchEvent(new CustomEvent('onDblClick', { detail: { name: 'Jane' } }));

      expect(mockDblCallback).toHaveBeenCalledTimes(1);
      expect(mockDblCallback).toHaveBeenCalledWith({ name: 'Jane' });

      service.unsubscribeAll();
      expect(removeEventSpy).toHaveBeenCalledWith('onClick', expect.any(Function));
      expect(removeEventSpy).toHaveBeenCalledWith('onDblClick', expect.any(Function));
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('removes every event when a shared callback subscription is unsubscribed', () => {
      const mockCallback = vi.fn();
      const subscription = service.subscribe(['onClick', 'onDblClick'], mockCallback);

      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      divContainer.dispatchEvent(new CustomEvent('onDblClick', { detail: { name: 'Jane' } }));
      expect(mockCallback).toHaveBeenCalledTimes(2);

      subscription.unsubscribe();

      divContainer.dispatchEvent(new CustomEvent('onClick'));
      divContainer.dispatchEvent(new CustomEvent('onDblClick'));
      expect(mockCallback).toHaveBeenCalledTimes(2);
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('removes a subscribe callback with camelCaseWithExtraOnPrefix', () => {
      const mockCallback = vi.fn();
      service.eventNamingStyle = 'camelCaseWithExtraOnPrefix';
      const subscription = service.subscribe('onDblClick', mockCallback);

      subscription.unsubscribe();
      divContainer.dispatchEvent(new CustomEvent('onOnDblClick'));

      expect(mockCallback).toHaveBeenCalledTimes(0); // never fired before unsubscribe either
    });

    it('should correctly unsubscribe all listeners when same callback is used for multiple events (array subscribe)', () => {
      const mockCallback = vi.fn();
      service.subscribe(['onClick', 'onDblClick'], mockCallback);

      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      divContainer.dispatchEvent(new CustomEvent('onDblClick', { detail: { name: 'Jane' } }));
      expect(mockCallback).toHaveBeenCalledTimes(2);

      service.unsubscribeAll();

      // both DOM listeners must be truly removed
      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      divContainer.dispatchEvent(new CustomEvent('onDblClick', { detail: { name: 'Jane' } }));
      expect(mockCallback).toHaveBeenCalledTimes(2);
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('allows a direct listener to be removed after unsubscribeAll', () => {
      const callback = vi.fn();
      service.subscribe('onClick', callback);
      service.unsubscribeAll();
      service.subscribeEvent('onClick', callback);

      service.unsubscribe('onClick', callback);
      divContainer.dispatchEvent(new CustomEvent('onClick'));

      expect(callback).not.toHaveBeenCalled();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('unsubscribes all listeners using camelCaseWithExtraOnPrefix', () => {
      const callback = vi.fn();
      service.eventNamingStyle = 'camelCaseWithExtraOnPrefix';
      service.subscribe('onDblClick', callback);

      service.unsubscribeAll();
      divContainer.dispatchEvent(new CustomEvent('onOnDblClick'));

      expect(callback).not.toHaveBeenCalled();
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('removes all listeners on dispose', () => {
      const mockCallback = vi.fn();

      service.subscribe('onClick', mockCallback);
      expect(service.subscribedEvents.length).toBe(1);

      service.dispose();

      divContainer.dispatchEvent(new CustomEvent('onClick', { detail: { name: 'John' } }));
      expect(mockCallback).not.toHaveBeenCalled();
    });

    it('should unsubscribe all PubSub by disposing all of them', () => {
      const mockDispose1 = vi.fn();
      const mockDispose2 = vi.fn();
      const mockSubscription1 = { dispose: mockDispose1 };
      const mockSubscription2 = { dispose: mockDispose2 };
      const mockSubscriptions = [mockSubscription1, mockSubscription2];

      service.unsubscribeAll(mockSubscriptions);

      expect(mockDispose1).toHaveBeenCalledTimes(1);
      expect(mockDispose2).toHaveBeenCalledTimes(1);
      expect(service.subscribedEvents.length).toBe(0);
    });

    it('should unsubscribe all PubSub by unsubscribing all of them', () => {
      const mockUnsubscribe1 = vi.fn();
      const mockUnsubscribe2 = vi.fn();
      const mockSubscription1 = { unsubscribe: mockUnsubscribe1 };
      const mockSubscription2 = { unsubscribe: mockUnsubscribe2 };
      const mockSubscriptions = [mockSubscription1, mockSubscription2];

      service.unsubscribeAll(mockSubscriptions);

      expect(mockUnsubscribe1).toHaveBeenCalledTimes(1);
      expect(mockUnsubscribe2).toHaveBeenCalledTimes(1);
      expect(service.subscribedEvents.length).toBe(0);
    });
  });
});
