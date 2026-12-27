import { 
    describe, 
    expect, 
    expectTypeOf, 
    it, 
} from 'vitest';
import {
    DController,
    DDeprecated,
    DGet,
    DHidden,
    getControllerRoutes,
} from '../../src';

// build:types compiles this file, so a decorator type that does not fit a
// class or a method fails the build.
@DHidden()
@DDeprecated()
@DController('/status')
class StatusController {
    @DGet('', [])
    @DHidden()
    @DDeprecated()
    status() {
        return 'ok';
    }
}

describe('DHidden and DDeprecated', () => {
    it('apply to a class and a method without changing the routes', () => {
        expect(getControllerRoutes(StatusController)).toHaveLength(1);
    });

    it('are typed as class and method decorators', () => {
        expectTypeOf(DHidden).returns.toEqualTypeOf<ClassDecorator & MethodDecorator>();
        expectTypeOf(DDeprecated).returns.toEqualTypeOf<ClassDecorator & MethodDecorator>();
    });
});
