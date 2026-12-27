import type { Inline } from '@siyar/content/types';
import { Fragment } from 'react';
import { Link } from 'react-router';
import { useLang } from '../i18n.ts';
import { storyPath } from '../routes.ts';

/** Draws the text of a story. Stories arrive as data, never as HTML, so nothing in them can run as code. */
export const RichText = ({ nodes }: { nodes: Inline[] }) =>
  nodes.map((node, i) => (
    <Fragment key={i}>
      <InlineNode node={node} />
    </Fragment>
  ));

const InlineNode = ({ node }: { node: Inline }) => {
  const { lang, t } = useLang();
  if (typeof node === 'string') return node;
  switch (node.t) {
    case 'em':
      return (
        <em>
          <RichText nodes={node.c} />
        </em>
      );
    case 'strong':
      return (
        <strong>
          <RichText nodes={node.c} />
        </strong>
      );
    case 'br':
      return <br />;
    case 'link':
      return (
        <a href={node.href}>
          <RichText nodes={node.c} />
        </a>
      );
    case 'story':
      return (
        <Link to={storyPath(lang, node.slug)}>
          <RichText nodes={node.c} />
        </Link>
      );
    case 'ref':
      return (
        <sup>
          <a className="reference-mark" href={`#ref-${node.n}`} aria-label={t.reference(node.n)}>
            {node.n}
          </a>
        </sup>
      );
  }
};

/** The words alone, for reading aloud. */
export const toPlainText = (nodes: Inline[]): string =>
  nodes
    .map((node) =>
      typeof node === 'string' ? node : node.t === 'br' ? ' ' : node.t === 'ref' ? '' : toPlainText(node.c),
    )
    .join('');
