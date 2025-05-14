import { assert } from '@std/assert';
import type { OutputPort } from '@domaincrafters/application';
import { UUID } from '@domaincrafters/std';
import { EntityId } from '@domaincrafters/domain';

export class MockUUIDOutputPort implements OutputPort<UUID> {
    private _output?: UUID;

    present(output: UUID): void {
        this._output = output;
    }

    assertPresentCalledWith(expected: EntityId): void {
        if (!this._output) {
            assert(false, 'Output not set.');
        }
        const expectedUUID = UUID.parse(expected.toString());
        assert(
            this._output.equals(expectedUUID),
            `Expected todoListId to be ${expected}, but got ${this._output}`,
        );
    }

    assertPresentNotCalled(): void {
        assert(!this._output, 'Output was set.');
    }
}