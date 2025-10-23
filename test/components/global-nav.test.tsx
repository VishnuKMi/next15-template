// import NavBar from '@components/ui/global-nav';
// import { render, screen } from '@testing-library/react';

// import Wrapper from '../TestWrapper';

// describe('Navbar Test', () => {
//   test('NavBar Text', async () => {
//     render(
//       <Wrapper>
//         <NavBar />
//       </Wrapper>,
//     );

//     expect(await screen.findByText(/Next 15/)).toBeInTheDocument();
//     expect(await screen.findByText(/Example/)).toBeInTheDocument();
//   });
// });

import NavBar from "@components/ui/global-nav";
import { render, screen } from "@testing-library/react";
import { SessionProvider } from "next-auth/react";

const mockSession = {
  user: { name: "Test User", email: "test@example.com" },
  expires: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
};

describe("Navbar Test", () => {
  test("NavBar Text", async () => {
    render(
      <SessionProvider session={mockSession}>
        <NavBar />
      </SessionProvider>,
    );

    expect(await screen.findByText(/Next 15/)).toBeInTheDocument();
    expect(await screen.findByText(/Example/)).toBeInTheDocument();
  });
});
