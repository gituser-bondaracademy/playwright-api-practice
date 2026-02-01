import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-exptect';

test.describe('Test Suite 1', () => {

    test('Sample PetClinic Test 1', async ({ api }) => {
    const ownersResponse = await api
        .path('/owners')
        .getRequest(200)
    expect(ownersResponse[0].firstName).toEqual('George')
    expect(ownersResponse[0].lastName).toEqual('Franklin')
})

test('Sample PetClinic Test 2', async ({ api }) => {
    const ownersResponse = await api
        .path('/owners')
        .getRequest(200)
    expect(ownersResponse[0].firstName).toEqual('George')
    expect(ownersResponse[0].lastName).toEqual('Franklin')
})

})

test('Sample PetClinic Test', async ({ api }) => {
    const ownersResponse = await api
        .path('/owners')
        .getRequest(200)
    expect(ownersResponse[0].firstName).toEqual('George')
    expect(ownersResponse[0].lastName).toEqual('Franklin')
})