/* Where every install / run command on the site gets StateGuard from. This is
   the ONLY place the install source is written down: the header copy button,
   the "Try it" steps and the contract-repair snippet all read from here.

   `pip install sguard` from PyPI currently installs 0.1.0, an old release
   without the relay, so until 0.2.0 is published every command installs from
   GitHub.

   WHEN sguard 0.2.0 IS ON PyPI: flip PUBLISHED_ON_PYPI to true. That one line
   switches every snippet to `uvx --from sguard …` / `pip install "sguard[pydantic]"`
   and hides the "install from GitHub" note under the quick start. */
export const PUBLISHED_ON_PYPI = false;

const GIT_SOURCE = 'git+https://github.com/dood1ebyte/stateguard';

/** What `uvx --from` points at. */
export const UVX_FROM = PUBLISHED_ON_PYPI ? 'sguard' : GIT_SOURCE;

/** The pip requirement, quoted so zsh does not glob the brackets. */
export const PIP_INSTALL = PUBLISHED_ON_PYPI
  ? 'pip install "sguard[pydantic]"'
  : `pip install "sguard[pydantic] @ ${GIT_SOURCE}"`;
